# Clarification

A follow-up question returned instead of an answer when the question has more than one meaning.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**clarification_id** | **str** | Identifier the client sends back in &#x60;answersClarification.id&#x60;. | 
**question** | **str** | The follow-up question, for example which of two metrics was meant. | 
**options** | [**List[ClarificationOption]**](ClarificationOption.md) | The possible meanings. | 

## Example

```python
from coa_data_layer_server.models.clarification import Clarification

# TODO update the JSON string below
json = "{}"
# create an instance of Clarification from a JSON string
clarification_instance = Clarification.from_json(json)
# print the JSON string representation of the object
print(Clarification.to_json())

# convert the object into a dict
clarification_dict = clarification_instance.to_dict()
# create an instance of Clarification from a dict
clarification_from_dict = Clarification.from_dict(clarification_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


