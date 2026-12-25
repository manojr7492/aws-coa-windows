# PutStudioQuestionResponseContent

The fields of a competency question.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**question_id** | **str** | Question id. | 
**text** | **str** | The question. | 
**expectation** | **str** | What a good answer looks like. | [optional] 
**last_check** | [**StudioQuestionCheck**](StudioQuestionCheck.md) |  | [optional] 
**created_at** | **str** | When it was created. | [optional] 
**updated_at** | **str** | When it was last saved. | [optional] 
**updated_by** | **str** | Who saved it last. | [optional] 

## Example

```python
from coa_control_plane_server.models.put_studio_question_response_content import PutStudioQuestionResponseContent

# TODO update the JSON string below
json = "{}"
# create an instance of PutStudioQuestionResponseContent from a JSON string
put_studio_question_response_content_instance = PutStudioQuestionResponseContent.from_json(json)
# print the JSON string representation of the object
print(PutStudioQuestionResponseContent.to_json())

# convert the object into a dict
put_studio_question_response_content_dict = put_studio_question_response_content_instance.to_dict()
# create an instance of PutStudioQuestionResponseContent from a dict
put_studio_question_response_content_from_dict = PutStudioQuestionResponseContent.from_dict(put_studio_question_response_content_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


