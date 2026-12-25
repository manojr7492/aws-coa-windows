# CheckStudioQuestionResponseContent


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**turn_id** | **str** | The turn that checks the question. | 
**seq** | **float** | Seq of the turn&#39;s first event. | 

## Example

```python
from coa_control_plane_server.models.check_studio_question_response_content import CheckStudioQuestionResponseContent

# TODO update the JSON string below
json = "{}"
# create an instance of CheckStudioQuestionResponseContent from a JSON string
check_studio_question_response_content_instance = CheckStudioQuestionResponseContent.from_json(json)
# print the JSON string representation of the object
print(CheckStudioQuestionResponseContent.to_json())

# convert the object into a dict
check_studio_question_response_content_dict = check_studio_question_response_content_instance.to_dict()
# create an instance of CheckStudioQuestionResponseContent from a dict
check_studio_question_response_content_from_dict = CheckStudioQuestionResponseContent.from_dict(check_studio_question_response_content_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


