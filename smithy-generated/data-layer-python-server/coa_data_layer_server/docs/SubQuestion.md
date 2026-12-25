# SubQuestion

One sub-question of a task plan.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**id** | **str** | Identifier of the sub-question, for example &#x60;sq1&#x60;. | 
**text** | **str** | The sub-question as it was asked, with earlier answers filled in. | 
**depends_on** | **List[str]** | Identifiers of the sub-questions whose answers this one needs. | [optional] 

## Example

```python
from coa_data_layer_server.models.sub_question import SubQuestion

# TODO update the JSON string below
json = "{}"
# create an instance of SubQuestion from a JSON string
sub_question_instance = SubQuestion.from_json(json)
# print the JSON string representation of the object
print(SubQuestion.to_json())

# convert the object into a dict
sub_question_dict = sub_question_instance.to_dict()
# create an instance of SubQuestion from a dict
sub_question_from_dict = SubQuestion.from_dict(sub_question_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


